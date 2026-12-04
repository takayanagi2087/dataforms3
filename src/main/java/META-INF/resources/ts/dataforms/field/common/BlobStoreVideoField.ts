/**
 * @fileOverview {@link BlobStoreVideoField}クラスを記述したファイルです。
 */

'use strict';

import { VideoField } from './VideoField.js';

/**
 * @class BlobStoreVideoField
 *
 * @extends VideoField
 * @deprecated UploadFieldに移行してください。
 */
export class BlobStoreVideoField extends VideoField {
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

