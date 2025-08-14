import { EncryptStorage } from 'encrypt-storage';



let browserStorageApi: {
    localStorage: EncryptStorage;
    sessionStorage: EncryptStorage;
} | null = null;

if (typeof window !== 'undefined') {
    browserStorageApi = {
        localStorage: new EncryptStorage("salaryReviewData", {
            prefix: 'salaryReviewApp',
            storageType: 'localStorage',
            encAlgorithm: 'AES'
        }),
        sessionStorage: new EncryptStorage("salaryReviewData", {
            prefix: 'salaryReviewApp',
            storageType: 'sessionStorage',
            encAlgorithm: 'AES'
        }),
    };
}

export default browserStorageApi;
