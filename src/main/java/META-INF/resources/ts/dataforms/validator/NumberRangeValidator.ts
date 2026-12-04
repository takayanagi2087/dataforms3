/**
 * @fileOverview {@link NumberRangeValidator}クラスを記述したファイルです。
 */

'use strict';

import { MessagesUtil } from '../util/MessagesUtil.js';
import { FieldValidator } from './FieldValidator.js';

/**
 * 数値範囲バリデータクラス。
 *
 * @extends FieldValidator
 */
export class NumberRangeValidator extends FieldValidator {
	/**
	 * 最小値。
	 */
	declare min: number;

	/**
	 * 最大値。
	 */
	declare max: number;
	
	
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
		if (this.isBlank(v)) {
			return true;
		}

		const value = String(v);

		// カンマを削除
		const ntext = value.replace(/,/g, '');
		const num = Number(ntext);

		return this.min <= num && num <= this.max;
	}

	/**
	 * エラーメッセージを取得します。
	 * @returns エラーメッセージ。
	 */
	public override getMessage(dspname: string): string {
		return MessagesUtil.getMessage(this.messageKey, dspname, "" + this.min, "" + this.max);
	}
}