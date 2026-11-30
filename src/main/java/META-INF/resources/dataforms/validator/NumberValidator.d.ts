/**
 * @fileoverview {@link NumberValidator}クラスを記述したファイルです。
 */
import { FieldValidator } from "./FieldValidator.js";
/**
 * 数値バリデータクラス。
 *
 * @extends FieldValidator
 */
export declare class NumberValidator extends FieldValidator {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * バリデーションを行ないます。
     * @param v 値。
     * @returns バリデーション結果。
     */
    validate(v: string | null | undefined): boolean;
}
//# sourceMappingURL=NumberValidator.d.ts.map