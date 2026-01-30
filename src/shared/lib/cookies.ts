import {cookies} from "next/dist/server/request/cookies";

export async function  getAccessToken() {
    const store = await cookies()
    return store.get('access_token')?.value
}

export async function  getRefreshToken() {
    const store = await cookies()
    return store.get('refresh_token')?.value
}
