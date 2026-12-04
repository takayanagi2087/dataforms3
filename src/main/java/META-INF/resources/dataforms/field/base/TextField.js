/**
 * @fileOverview {@link TextField}クラスを記述したファイルです。
 */
'use strict';
import { Field } from './Field.js';
/**
 * @class TextField
 * テキストフィールドクラス。
 * <pre>
 * テキストフィールドの基底クラスです。
 * </pre>
 * @extends Field
 */
export class TextField extends Field {
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
 * 値を設定します。
 * @param value 設定値。
 */
    setValue(value) {
        if (value == null) {
            super.setValue("");
        }
        else {
            const ut = this.safeUnescape(value);
            super.setValue(ut);
        }
    }
}
