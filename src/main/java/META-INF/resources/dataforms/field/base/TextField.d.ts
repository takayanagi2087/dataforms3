/**
 * @fileOverview {@link TextField}クラスを記述したファイルです。
 */
import { Field } from './Field.js';
/**
 * @class TextField
 * テキストフィールドクラス。
 * <pre>
 * テキストフィールドの基底クラスです。
 * </pre>
 * @extends Field
 */
export declare class TextField extends Field<string | null, string | null> {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
 * 値を設定します。
 * @param value 設定値。
 */
    setValue(value: string | null): void;
}
//# sourceMappingURL=TextField.d.ts.map