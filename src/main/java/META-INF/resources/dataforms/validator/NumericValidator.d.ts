/**
 * @fileOverview {@link NumericValidator}クラスを記述したファイルです。
 */
import { FieldValidator } from './FieldValidator.js';
/**
 * Numeric型数値バリデータクラス。
 * DBのNumeric型用のチェックで、精度と小数点以下桁数もチェックします。
 *
 * @extends FieldValidator
 */
export declare class NumericValidator extends FieldValidator {
    /**
     * 有効桁数。
     */
    precision: number;
    /**
     * 少数点以下の桁数。
     */
    scale: number;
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
    /**
     * エラーメッセージを取得します。
     * @returns エラーメッセージ。
     */
    getMessage(dspname: string): string;
}
//# sourceMappingURL=NumericValidator.d.ts.map