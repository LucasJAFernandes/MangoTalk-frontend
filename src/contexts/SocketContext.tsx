"use client";

import {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState,
    ReactNode,
} from "react";

import io, { Socket } from "socket.io-client";
import { useRouter } from "next/navigation";
import { getAccessToken } from "@/app/actions/auth";
import { tryRefreshToken } from "@/lib/server-fetch";

interface SocketContextType {
    socket: Socket | null;
    isConnected: boolean;
}

const SocketContext = createContext<SocketContextType>({
    socket: null,
    isConnected: false,
});

export const useSocket = () => useContext(SocketContext);

interface SocketProviderProps {
    children: ReactNode;
}

export function SocketProvider({ children }: SocketProviderProps) {
    const router = useRouter();
    const [isConnected, setIsConnected] = useState(false);
    const [socket, setSocket] = useState<Socket | null>(null);
    const socketRef = useRef<Socket | null>(null);

    useEffect(() => {
        if (process.env.NEXT_PUBLIC_PREVIEW_MODE === "true") {
            return;
        }

        // Cache em memória do token atual, partilhado por toda a vida do socket.
        // Evita chamar a Server Action em cada tentativa se já tivermos um token fresco.
        let currentToken: string | null = null;
        let refreshingPromise: Promise<string | null> | null = null;

        async function resolveToken(): Promise<string | null> {
            if (currentToken) return currentToken;

            const token = await getAccessToken();
            if (token) {
                currentToken = token;
                return token;
            }

            // Sem access_token válido — tenta renovar via refresh_token.
            return refreshToken();
        }

        async function refreshToken(): Promise<string | null> {
            if (refreshingPromise) return refreshingPromise;

            refreshingPromise = (async () => {
                const newToken = await tryRefreshToken();
                currentToken = newToken;
                return newToken;
            })();

            const result = await refreshingPromise;
            refreshingPromise = null;
            return result;
        }

        const socketInstance = io(
            process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:4000",
            {
                // auth como FUNÇÃO: corre em toda tentativa de conexão (inicial,
                // manual via connect(), ou automática do motor de reconexão),
                // garantindo que nunca reenviamos um token velho.
                auth: async (cb) => {
                    const token = await resolveToken();
                    cb({ token });
                },
                transports: ["websocket"],
                autoConnect: true,
            }
        );

        socketInstance.on("connect", () => {
            setSocket(socketInstance);
            setIsConnected(true);
        });

        socketInstance.on("auth:expired", () => {
            // O access_token expirou a meio da ligação — invalida o cache para
            // que a próxima tentativa de conexão vá buscar um token novo.
            currentToken = null;
        });

        socketInstance.on("disconnect", async (reason) => {
            setIsConnected(false);

            if (reason === "io server disconnect") {
                // Desconexão iniciada pelo servidor (ex.: token expirado) — o
                // motor de reconexão automática do socket.io-client NÃO corre
                // neste caso específico, por isso reconectamos manualmente.
                const token = await refreshToken();
                if (token) {
                    socketInstance.connect();
                } else {
                    // refresh_token também inválido/expirado — sessão morreu de vez.
                    router.replace("/auth");
                }
            }
            // Para os restantes motivos (perda de rede, ping timeout, etc.),
            // o motor de reconexão automática já trata sozinho.
        });

        socketInstance.on("connect_error", (error) => {
            console.error("Erro socket:", error.message);
            if (error.message === "AUTH_INVALID" || error.message === "AUTH_REQUIRED") {
                router.replace("/auth");
            }
        });

        socketRef.current = socketInstance;

        return () => {
            socketInstance.disconnect();
            socketRef.current = null;
        };
    }, [router]);

    return (
        <SocketContext.Provider
            value={{
                socket,
                isConnected,
            }}
        >
            {children}
        </SocketContext.Provider>
    );
}