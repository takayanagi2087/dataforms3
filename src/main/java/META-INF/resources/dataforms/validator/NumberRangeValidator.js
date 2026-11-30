/**
 * @fileOverview {@link NumberRangeValidator}クラスを記述したファイルです。
 */
'use strict';
import { MessagesUtil } from '../util/MessagesUtil.js';
import { FieldValidator } from './FieldValidator.js';
/**
 * 数値範囲バリデータクラス。
 *
 * @extends FieldValidator
 */
export class NumberRangeValidator extends FieldValidator {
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
        if (this.isBlank(v)) {
            return true;
        }
        const value = String(v);
        // カンマを削除
        const ntext = value.replace(/,/g, '');
        const num = Number(ntext);
        return this.min <= num && num <= this.max;
    }
    /**
     * エラーメッセージを取得します。
     * @returns エラーメッセージ。
     */
    getMessage(dspname) {
        return MessagesUtil.getMessage(this.messageKey, dspname, "" + this.min, "" + this.max);
    }
}
