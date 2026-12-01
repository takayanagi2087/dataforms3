/**
 * @fileOverview {@link CheckListBoxField}クラスを記述したファイルです。
 */
import { SingleSelectField } from './SingleSelectField.js';
/**
 * @class CheckListBoxField
 * 複数選択リストフィールドクラス。
 * <pre>
 * </pre>
 * @extends SingleSelectField
 */
export declare class RadioListBoxField extends SingleSelectField {
    #private;
    /**
     * 各項目の間に改行を追加します。
     */
    addBr(): void;
    /**
     * オプションを設定します。
     * @param opt オプション情報。
     */
    setOptionList(opt: Array<{
        value: string;
        name: string;
    }> | null): void;
}
//# sourceMappingURL=RadioListBoxField.d.ts.map