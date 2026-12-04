/**
 * @fileOverview {@link UpdateUserIdField}クラスを記述したファイルです。
 */

'use strict';

import { BigintField } from '../sqltype/BigintField.js';

/**
 * @class UpdateUserIdField
 *
 * @extends BigintField
 */
export class UpdateUserIdField extends BigintField {
	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
	}

	/**
	 * HTMLエレメントとの対応付けを行います。
	 */
	public override attach() {
		super.attach();
	}
}

