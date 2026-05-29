import type { IApiResponse } from "../dto/apiResponse";

export async function get<T>(pages: Pages | null, entityType: string, options: string): Promise<IApiResponse<T>> {
    if (!pages?.webAPI) {
        throw new Error("Pages not initialized yet");
    }
    console.log(`getting ${entityType}${options}`);
    const result = await pages.webAPI.retrieveMultipleRecords(entityType, options);
    return result as unknown as IApiResponse<T>;
}
