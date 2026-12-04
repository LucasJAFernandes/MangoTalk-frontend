import { ReactNode, useState } from "react";
import { Dialog } from "@/components/atoms/Dialog";
import Sidebar from "@/components/organisms/Sidebar";
import { VoiceCallOverlay } from "@/components/organisms/VoiceCallOverlay";
import { ModalUser } from "@/components/organisms/modaluser";
import { ModalEditUser } from "@/components/organisms/ModalEditUser";
import { PageHeader } from "@/components/organisms/PageHeader";

interface DashboardShellProps {
  children: ReactNode;
  modalOpen: boolean;
  editModalOpen: boolean;
  onModalChange: (open: boolean) => void;
  onEditModalChange: (open: boolean) => void;
  onEditClick: () => void;
}

export function DashboardShell({
  children,
  modalOpen,
  editModalOpen,
  onModalChange,
  onEditModalChange,
  onEditClick,
}: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div
      className="flex h-screen w-full font-sans overflow-hidden dark:bg-[#0f0f0f] dark:text-gray-100 text-gray-800 bg-[#f5f5f0]"
      style={{ fontFamily: "'DM Sans', 'Nunito', system-ui, sans-serif" }}
    >
      <Sidebar
        openModal={() => onModalChange(true)}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <Dialog open={editModalOpen} onOpenChange={onEditModalChange}>
        <ModalEditUser setModal={onEditModalChange} open={editModalOpen} />
      </Dialog>
      <Dialog open={modalOpen} onOpenChange={onModalChange}>
        <ModalUser setModal={onModalChange} open={modalOpen} onEditClick={onEditClick} />
      </Dialog>

      <main className="flex-1 flex flex-col overflow-hidden min-h-0">
        <PageHeader onMenuClick={() => setSidebarOpen(true)} />
        <div className="flex-1 min-h-0 overflow-hidden">{children}</div>
        <VoiceCallOverlay />
      </main>
    </div>
  );
}