/**
 * @fileoverview {@link NumberValidator}クラスを記述したファイルです。
 */
import { FieldValidator } from "./FieldValidator.js";
/**
 * 数値バリデータクラス。
 *
 * @extends FieldValidator
 */
export class NumberValidator extends FieldValidator {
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
        const value = "" + v;
        // カンマを削除
        const ntext = value.replace(/,/g, "");
        const n = Number(ntext);
        return !isNaN(n);
    }
}
