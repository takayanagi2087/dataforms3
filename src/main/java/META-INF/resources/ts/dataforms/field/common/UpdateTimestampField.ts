/**
 * @fileOverview {@link UpdateTimestampField}クラスを記述したファイルです。
 */

'use strict';

import { TimestampField } from '../sqltype/TimestampField.js';

/**
 * @class UpdateTimestampField
 *
 * @extends TimestampField
 */
export class UpdateTimestampField extends TimestampField {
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

