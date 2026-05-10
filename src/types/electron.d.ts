export {};

declare global {
  interface Window {
    electronAPI: {
      isElectron: boolean;
      checkDownload: () => Promise<boolean>;
    };
  }
}