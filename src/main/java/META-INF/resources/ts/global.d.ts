/**
 * まだTypescript化されていないクラスのとりあえずの型設定。
 */

import { Page } from './dataforms/controller/Page.js';

interface Logger {
	log(message: string, ...values: unknown[]): void;
	info(message: string, ...values: unknown[]): void;
	warn(message: string, ...values: unknown[]): void;
	error(message: string, ...values: unknown[]): void;
	dir(obj: any): void;
}



declare global {
	const logger: Logger;
	const currentPage: Page;

	type UploadFile = {
		fileName: string;
		size: string | number;
		downloadParameter: string | null;
		url?: string | null;
	};
		
	/*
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

*/
}


export {}