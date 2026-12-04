/**
 * @fileOverview {@link MaxLengthValidator}クラスを記述したファイルです。
 */

'use strict';

import { MessagesUtil } from '../util/MessagesUtil.js';
import { FieldValidator } from './FieldValidator.js';

/**
 * 最大長バリデータクラス。
 *
 * @extends FieldValidator
 */
export class MaxLengthValidator extends FieldValidator {
	/**
	 * 文字長。
	 */
	declare length: number;

	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
	}

	/**
	 * バリデーションを行ないます。
	 * @param v 値。
	 * @returns バリデーション結果。
	 */
	public override validate(v: string | null | undefined): boolean {
		if (v == null) {
			return true;
		}
		if (this.isBlank(v)) {
			return true;
		}

		return v.length <= this.length;
	}

	/**
	 * エラーメッセージを取得します。
	 * @param dspname 項目名。
	 * @returns エラーメッセージ。
	 */
	public override getMessage(dspname: string): string {
		return MessagesUtil.getMessage(this.messageKey, dspname, "" + this.length);
	}
}