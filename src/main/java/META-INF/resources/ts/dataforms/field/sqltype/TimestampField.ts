/**
 * @fileOverview {@link TimestampField}クラスを記述したファイルです。
 */

import { MessagesUtil } from '../../util/MessagesUtil.js';
import { DateTimeField } from '../base/DateTimeField.js';

/**
 * @class TimestampField
 * Timestamp型フィールドクラス。
 * <pre>
 * </pre>
 * @extends DateTimeField
 */
export class TimestampField extends DateTimeField {
	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
		this.displayFormat = MessagesUtil.getMessage('format.timestampfield');
		this.editFormat = MessagesUtil.getMessage('editformat.timestampfield');
	}

	/**
	 * HTMLエレメントとの対応付けを行います。
	 */
	public override attach(): void {
		super.attach();
		const comp = this.get();
		if (!comp!.prop('readonly')) {
			this.setFormat(this.displayFormat, this.editFormat);
		}
		this.backupStyle();
	}
}
