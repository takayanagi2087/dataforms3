/**
 * @fileOverview {@link SingleSelectField}クラスを記述したファイルです。
 */
import { SelectField } from './SelectField.js';
/**
 * @class SingleSelectField
 * 単一選択リストクラス。
 * <pre>
 * </pre>
 * @extends SelectField
 */
export declare class SingleSelectField<GET_TYPE = string | number | null, SET_TYPE = string | number | null> extends SelectField<GET_TYPE, SET_TYPE> {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * INPUTまたはSELECTタグへ値を設定します。
     * @param comp 値を設定するコンポーネント。
     * @param value 値。
     */
    setInputValue(comp: JQuery, value: string): void;
    /**
     * 値を取得します。
     * @return 値。
     */
    getValue(): GET_TYPE;
}
//# sourceMappingURL=SingleSelectField.d.ts.map