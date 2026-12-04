/**
 * @fileOverview {@link NumberField}クラスを記述したファイルです。
 */
import { Field } from './Field.js';
/**
 * @class NumberField
 * 数値フィールドクラス。
 * <pre>
 * 各種数値フィールドの基底クラスです。
 * </pre>
 * @extends Field
 */
export declare class NumberField extends Field<number | null, number | string | null> {
    precision: number;
    scale: number;
    commaFormat: boolean;
    /**
     * HTMLエレメントとの対応付けを行います。
     * <pre>
     * focus, blurイベント処理を登録し、カンマの付け外しを行います。
     * </pre>
     */
    attach(): void;
    /**
     * 3桁ごとにカンマを追加するします。
     * @param v 数値文字列。
     * @returns カンマを追加した文字列。
     */
    protected addComma(v: string): string;
    /**
     * カンマを削除します。
     * @param v カンマを含む文字列。
     * @returns カンマを削除した文字列。
     */
    protected delComma(v: string): string;
    /**
     * 小数点以下の桁数を調節します。
     * @param v 値。
     * @return 小数点以下の桁数を調整した文字列。
     */
    protected adjustScale(v: string | null): string;
    /**
     * 値を設定します。
     * @param value 設定値。
     */
    setValue(value: number | string | null): void;
    /**
     * 値を取得します。
     * @return 値。
     */
    getValue(): number | null;
    /**
     * マップ中の対応フィールドを比較します。
     * @param a 比較対象のマップ1。
     * @param b 比較対象のマップ2。
     * @returns 比較結果。
     */
    comp(a: Record<string, unknown>, b: Record<string, unknown>): number;
}
//# sourceMappingURL=NumberField.d.ts.map