import type { IApiResponse } from "../dto/apiResponse"
import type { pos_Request } from "../dto/request"

const PORTAL_URI = "https://lpdemo.powerappsportals.com"

export async function get(): Promise<IApiResponse<pos_Request>> {
    const response = await fetch(PORTAL_URI + "/_api/pos_requests")
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
    }
    return response.json()
}
