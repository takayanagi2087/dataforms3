/**
 * @fileOverview {@link NumericValidator}クラスを記述したファイルです。
 */
'use strict';
import { MessagesUtil } from '../util/MessagesUtil.js';
import { FieldValidator } from './FieldValidator.js';
/**
 * Numeric型数値バリデータクラス。
 * DBのNumeric型用のチェックで、精度と小数点以下桁数もチェックします。
 *
 * @extends FieldValidator
 */
export class NumericValidator extends FieldValidator {
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
     * バリデーションを行ないます。
     * @param v 値。
     * @returns バリデーション結果。
     */
    validate(v) {
        if (v == null) {
            return true;
        }
        if (this.isBlank(v)) {
            return true;
        }
        const value = String(v);
        // カンマを削除
        let sc = 0;
        const abs = value.replace(/[-+,]/g, '');
        const sidx = abs.indexOf('.');
        let ln = abs.length;
        if (sidx >= 0) {
            sc = abs.length - sidx - 1;
            ln = sidx;
        }
        if (ln > this.precision - this.scale) {
            return false;
        }
        if (sc > this.scale) {
            return false;
        }
        return true;
    }
    /**
     * エラーメッセージを取得します。
     * @returns エラーメッセージ。
     */
    getMessage(dspname) {
        const ret = MessagesUtil.getMessage(this.messageKey, dspname, "" + this.precision, "" + this.scale);
        if (ret == null) {
            return "The message is not defined.";
        }
        else {
            return ret;
        }
    }
}
