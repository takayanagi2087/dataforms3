/**
 * @fileOverview {@link TextField}クラスを記述したファイルです。
 */

'use strict';

import { Field } from './Field.js';

/**
 * @class TextField
 * テキストフィールドクラス。
 * <pre>
 * テキストフィールドの基底クラスです。
 * </pre>
 * @extends Field
 */
export class TextField extends Field<string | null, string | null> {
	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
	}

		/**
	 * 値を設定します。
	 * @param value 設定値。
	 */
	public override setValue(value: string | null): void {
		if (value == null) {
			super.setValue("");
		} else {
			const ut = this.safeUnescape(value);
			super.setValue(ut);
		}
	}
}
