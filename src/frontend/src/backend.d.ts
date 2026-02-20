import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface AdSenseAccount {
    status: string;
    accountId: string;
    publisherId: string;
    email: string;
    creationDate: bigint;
    accountName: string;
}
export interface backendInterface {
    addAccount(account: AdSenseAccount): Promise<void>;
    deleteAccount(accountId: string): Promise<void>;
    getAccount(accountId: string): Promise<AdSenseAccount>;
    getAllAccounts(): Promise<Array<AdSenseAccount>>;
    updateAccount(account: AdSenseAccount): Promise<void>;
}
