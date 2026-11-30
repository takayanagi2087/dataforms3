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
    constructor() {
        super();
        this.displayFormat = MessagesUtil.getMessage('format.timestampfield');
        this.editFormat = MessagesUtil.getMessage('editformat.timestampfield');
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach() {
        super.attach();
        const comp = this.get();
        if (!comp.prop('readonly')) {
            this.setFormat(this.displayFormat, this.editFormat);
        }
        this.backupStyle();
    }
}
