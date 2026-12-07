/**
 * @fileOverview {@link SelectField}クラスを記述したファイルです。
 */
import { Field } from '../base/Field.js';
/**
 * 選択肢オプション情報。
 */
export type SelectOption = {
    value: string;
    name: string;
    [key: string]: unknown;
};
/**
 * @class SelectField
 * 選択肢フィールドクラス。
 * <pre>
 * 各種選択肢フィールドの基底クラスです。
 * </pre>
 * @extends Field
 * @prop optionList 選択肢リスト。
 *
 */
export declare class SelectField<GET_TYPE, SET_TYPE> extends Field<GET_TYPE, SET_TYPE> {
    /**
     * 空白オプションあり。
     */
    blankOption: boolean;
    /**
     * 選択オプション。
     */
    optionList: SelectOption[] | null;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLの要素との対応付けを行ないます。
     * <pre>
     * setOptionListを呼び出し、選択肢を設定します。
     * </pre>
     */
    attach(): void;
    /**
     * 対応するHTMLの要素を取得する.
     * @returns 対応するHTMLエレメント。
     */
    get(id?: string): JQuery | null;
    /**
     * 値に対応する選択肢の名称を取得します。
     * @param value 値。
     * @return 名称。
     */
    getOptionName(value: unknown): string;
    /**
     * SPAN等の表示用タグへ値を設定します。
     * <pre>
     * 選択肢の場合は値ではなく名称を設定します。
     * </pre>
     * @param comp コンポーネント。
     * @param value 値。
     */
    setTextValue(comp: JQuery, value: unknown): void;
    /**
     * SelectタグのOptionを展開します。
     */
    protected setSelectOptionList(): void;
    /**
     * ラジオボタンのリストを展開します。
     */
    protected setRadioOptionList(): void;
    /**
     * チェックボックスのリストを展開します。
     */
    protected setCheckboxOptionList(): void;
    /**
     * 選択肢を対応する要素に設定します。
     * @param optlist 選択肢のリスト。
     */
    setOptionList(optlist?: SelectOption[] | null): void;
}
//# sourceMappingURL=SelectField.d.ts.map