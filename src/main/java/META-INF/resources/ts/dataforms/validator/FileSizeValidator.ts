/**
 * @fileoverview {@link FileSizeValidator}クラスを記述したファイルです。
 */

import { WebComponent } from "../controller/WebComponent.js";
import { UploadFile } from "../field/upload/UploadField.js";
import { MessagesUtil } from "../util/MessagesUtil.js";
import { FieldValidator } from "./FieldValidator.js";


/**
 * 最大ファイルサイズバリデータクラス。
 *
 * @extends FieldValidator
 */
export class FileSizeValidator extends FieldValidator {
	/**
	 * 親コンポーネント。
	 */
	declare parent: WebComponent; // フレームワークが実行時に設定

	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
	}

	
	/**
	 * 最大ファイルサイズ。
	 */
	declare maxFileSize: number; 
	/**
	 * バリデーションを行ないます。
	 * @param v 値。
	 * @returns バリデーション結果。
	 */
	public override validate(v: UploadFile | string | null | undefined): boolean {
		if (v === null || v === undefined) {
			return true;
		}
		if (typeof v === "string") {
			// 文字列の場合旧バージョンのFileField系のクラスと判断する。
			const str = v as string;
			if (this.isBlank(str)) {
				return true;
			}
			const p = this.parent.get();
			if (p != null) {
				const fileInput = p[0] as HTMLInputElement;
				if (fileInput != null) {
					if (fileInput.files && fileInput.files.length > 0) {
						const size = fileInput.files[0]!.size;
						return size <= this.maxFileSize;
					}
				}
			}
		} else {
			// UploadFileValueの場合新バージョンのUploadField対応。
			const uf = v as UploadFile;
			return Number(uf.size) <= this.maxFileSize;
		}
		return true;
	}

	/**
	 * エラーメッセージを取得します。
	 * @param dspname 項目名。
	 * @returns エラーメッセージ。
	 */
	public override getMessage(dspname: string): string {
		const maxFileSizeMB = (this.maxFileSize / 1024 / 1024) + "MB";
		return MessagesUtil.getMessage(this.messageKey, dspname, maxFileSizeMB);
	}
}
