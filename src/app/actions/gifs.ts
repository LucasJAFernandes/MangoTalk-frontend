"use server";

import { GiphyFetch } from "@giphy/js-fetch-api";

const gf = new GiphyFetch(process.env.GIF_KEY || "");

export async function getGifs(search: string, offset: number = 0, limit: number = 20) {
  if (!process.env.GIF_KEY) {
    throw new Error("GIF_KEY não configurada no servidor.");
  }
  return gf.search(search, { offset, limit });
}
