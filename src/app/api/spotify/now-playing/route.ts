import { NextResponse } from "next/server";

const client_id = process.env.SPOTIFY_CLIENT_ID;
const client_secret = process.env.SPOTIFY_CLIENT_SECRET;
const refresh_token = process.env.SPOTIFY_REFRESH_TOKEN;

const basic = Buffer.from(`${client_id}:${client_secret}`).toString("base64");
const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";
const NOW_PLAYING_ENDPOINT = "https://api.spotify.com/v1/me/player/currently-playing";

async function getAccessToken() {
  const response = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refresh_token || "",
    }),
  });

  return response.json();
}

export async function GET() {
  // Se não houver credenciais, retorna offline
  if (!client_id || !client_secret || !refresh_token) {
    return NextResponse.json({
      isPlaying: false,
      title: "Nenhuma música tocando",
      artist: "Spotify • Offline",
    });
  }

  try {
    const { access_token } = await getAccessToken();

    const response = await fetch(NOW_PLAYING_ENDPOINT, {
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
      next: { revalidate: 60 }, // Cache por 1 minuto
    });

    // Spotify retorna 204 quando nada está tocando
    if (response.status === 204 || response.status > 400) {
      return NextResponse.json({
        isPlaying: false,
        title: "Nenhuma música tocando",
        artist: "Spotify",
      });
    }

    const song = await response.json();

    if (!song.item) {
      return NextResponse.json({
        isPlaying: false,
        title: "Nenhuma música tocando",
        artist: "Spotify",
      });
    }

    const isPlaying = song.is_playing;
    const title = song.item.name;
    const artist = song.item.artists.map((a: { name: string }) => a.name).join(", ");
    const album = song.item.album.name;
    const albumImageUrl = song.item.album.images[0]?.url;
    const songUrl = song.item.external_urls.spotify;

    return NextResponse.json({
      isPlaying,
      title,
      artist,
      album,
      albumImageUrl,
      songUrl,
    });
  } catch (error) {
    console.error("Spotify API Error:", error);
    return NextResponse.json({
      isPlaying: false,
      title: "Nenhuma música tocando",
      artist: "Spotify • Erro",
    });
  }
}
