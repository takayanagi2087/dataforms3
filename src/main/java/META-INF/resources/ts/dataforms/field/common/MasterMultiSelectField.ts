/**
 * @fileOverview {@link MasterMultiSelectField}クラスを記述したファイルです。
 */

'use strict';

import { MultiSelectField } from './MultiSelectField.js';

/**
 * @class MasterMultiSelectField
 *
 * @extends MultiSelectField
 */
export class MasterMultiSelectField extends MultiSelectField {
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

