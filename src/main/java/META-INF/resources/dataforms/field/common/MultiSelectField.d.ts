/**
 * @fileOverview {@link MultiSelectField}クラスを記述したファイルです。
 */
import { SelectField } from './SelectField.js';
/**
 * @class MultiSelectField
 * 複数選択リストフィールドクラス。
 * <pre>
 * </pre>
 * @extends SelectField
 */
export declare class MultiSelectField extends SelectField<Array<string | number> | null, Array<string | number> | null> {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * 対応するコンポーネントに値を設定します。
     * <pre>
     * 対応するのは、マルチ選択可能なselectまたは同一nameを持つチェックボックスです。
     * </pre>
     * @param value 値。
     *
     */
    setValue(value: Array<string | number> | null): void;
    /**
     * SPAN等の表示用タグへ値を設定します。
     * @param comp コンポーネント。
     * @param value 値。
     */
    setTextValue(comp: JQuery, value: Array<string | number> | null): void;
    /**
     * 値を取得します。
     * @return 値。
     */
    getValue(): Array<string | number> | null;
}
//# sourceMappingURL=MultiSelectField.d.ts.map