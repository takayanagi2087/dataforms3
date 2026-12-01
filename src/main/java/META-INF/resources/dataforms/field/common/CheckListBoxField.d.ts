/**
 * @fileOverview {@link CheckListBoxField}クラスを記述したファイルです。
 */
import { MultiSelectField } from './MultiSelectField.js';
/**
 * @class CheckListBoxField
 * 複数選択リストフィールドクラス。
 * <pre>
 * </pre>
 * @extends MultiSelectField
 */
export declare class CheckListBoxField extends MultiSelectField {
    #private;
    /**
     * 各項目の間に改行を追加します。
     */
    protected addBr(): void;
    /**
     * オプションを設定します。
     * @param opt オプション情報。
     */
    setOptionList(opt: Array<{
        value: string;
        name: string;
    }> | null): void;
}
//# sourceMappingURL=CheckListBoxField.d.ts.map