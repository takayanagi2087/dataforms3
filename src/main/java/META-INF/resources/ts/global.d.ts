/**
 * まだTypescript化されていないクラスのとりあえずの型設定。
 */

interface Page {
	contextPath: string;
	errorPage: string;
	csrfToken?: string | null;
	contextPath: string;
	lock(): void;
	unlock(): void;
	alert?(title: unknown, message: string): void | Promise<void>;
	reportError(e: Exception): void;
	getComponent(id: string): WebComponent;
}

interface Logger {
	log(message: string, ...values: unknown[]): void;
	info(message: string, ...values: unknown[]): void;
	warn(message: string, ...values: unknown[]): void;
	error(message: string, ...values: unknown[]): void;
	dir(obj: any): void;
}


declare global {
	
	interface Window {
		currentPage: Page;
		logger: Logger;
	}
	const currentPage: Page;
	const logger: Logger;
	
	type FileFieldValue = {
		fileName: string;
		size: string | number;
		downloadParameter: string;
	};

	type UploadFile = {
		fileName: string;
		size: string | number;
		downloadParameter: string | null;
		url?: string | null;
	};
}


export {}