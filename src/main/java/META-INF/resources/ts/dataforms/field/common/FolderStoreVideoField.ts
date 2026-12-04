/**
 * @fileOverview {@link FolderStoreVideoField}クラスを記述したファイルです。
 */

'use strict';

import { VideoField } from './VideoField.js';

/**
 * @class FolderStoreVideoField
 *
 * @extends VideoField
 * @deprecated UploadFieldに移行してください。
 * 
 */
export class FolderStoreVideoField extends VideoField {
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

