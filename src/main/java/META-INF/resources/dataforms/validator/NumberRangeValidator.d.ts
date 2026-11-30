/**
 * @fileOverview {@link NumberRangeValidator}クラスを記述したファイルです。
 */
import { FieldValidator } from './FieldValidator.js';
/**
 * 数値範囲バリデータクラス。
 *
 * @extends FieldValidator
 */
export declare class NumberRangeValidator extends FieldValidator {
    /**
     * 最小値。
     */
    min: number;
    /**
     * 最大値。
     */
    max: number;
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
//# sourceMappingURL=NumberRangeValidator.d.ts.map