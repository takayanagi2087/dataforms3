/**
 * @fileOverview {@link MultiFileUploadField}クラスを記述したファイルです。
 */

'use strict';

import { FileObjectField } from './FileObjectField.js';

/**
 * @class MultiFileUploadField
 * ファイルアップロードフィールドクラス。
 * @extends FileField
 * @deprecated UploadFieldに移行してください。
 */
export class MultiFileUploadField extends FileObjectField {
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

