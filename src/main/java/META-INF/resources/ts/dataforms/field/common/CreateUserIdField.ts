/**
 * @fileOverview {@link CreateUserIdField}クラスを記述したファイルです。
 */

'use strict';

import { BigintField } from '../sqltype/BigintField.js';

/**
 * @class CreateUserIdField
 *
 * @extends BigintField
 */
export class CreateUserIdField extends BigintField {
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

