/**
 * @fileOverview {@link MaxLengthValidator}クラスを記述したファイルです。
 */
import { FieldValidator } from './FieldValidator.js';
/**
 * 最大長バリデータクラス。
 *
 * @extends FieldValidator
 */
export declare class MaxLengthValidator extends FieldValidator {
    /**
     * 文字長。
     */
    length: number;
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
     * @param dspname 項目名。
     * @returns エラーメッセージ。
     */
    getMessage(dspname: string): string;
}
//# sourceMappingURL=MaxLengthValidator.d.ts.map