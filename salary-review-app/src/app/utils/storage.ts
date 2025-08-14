import { EncryptStorage } from "encrypt-storage";

const storageKey = 'salaryReviewData';

let browserStorageApi: {
    localStorage: EncryptStorage;
    sessionStorage: EncryptStorage;
} | null = null;

if (typeof window !== 'undefined') {
    browserStorageApi = {
        localStorage: new EncryptStorage(storageKey, {
            prefix: 'salaryReviewApp',
            storageType: 'localStorage',
            encAlgorithm: 'AES'
        }),
        sessionStorage: new EncryptStorage(storageKey, {
            prefix: 'salaryReviewApp',
            storageType: 'sessionStorage',
            encAlgorithm: 'AES'
        }),
    };
}

export default browserStorageApi;
