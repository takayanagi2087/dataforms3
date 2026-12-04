/**
 * @fileOverview {@link RecordIdField}クラスを記述したファイルです。
 */

'use strict';

import { BigintField } from '../sqltype/BigintField.js';

/**
 * @class RecordIdField
 *
 * @extends BigintField
 */
export class RecordIdField extends BigintField {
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

