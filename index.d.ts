/**
 * crx-hotreload - Watches for file changes in your Chrome extension's directory
 */

declare namespace crxHotReload {
    interface FileEntry {
        name: string;
        lastModifiedDate: Date;
    }

    /**
     * Recursively reads all files in a directory
     */
    function filesInDirectory(dir: DirectoryEntry): Promise<File[]>;

    /**
     * Generates a timestamp string from all files in a directory
     */
    function timestampForFilesInDirectory(dir: DirectoryEntry): Promise<string>;

    /**
     * Watches a directory for file changes and reloads the extension
     */
    function watchChanges(dir: DirectoryEntry, lastTimestamp?: string): void;
}

declare module 'crx-hotreload' {
    export = crxHotReload;
}

// Chrome extension types referenced by this module
interface DirectoryEntry {
    createReader(): DirectoryReader;
    isDirectory: boolean;
    isFile: boolean;
    name: string;
}

interface DirectoryReader {
    readEntries(
        callback: (entries: DirectoryEntry[]) => void
    ): void;
}

interface File {
    name: string;
    lastModifiedDate: Date;
}
