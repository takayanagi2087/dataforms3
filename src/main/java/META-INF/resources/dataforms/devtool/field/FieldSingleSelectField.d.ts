/**
 * @fileOverview FieldSingleSelectFieldクラスを記述したファイルです。
 */
import { VarcharSingleSelectField } from '../../field/common/VarcharSingleSelectField.js';
/**
 * @class FieldSingleSelectField
 *
 * @extends VarcharSingleSelectField
 */
export declare class FieldSingleSelectField extends VarcharSingleSelectField {
    /**
     * 自動オプション取得。
     */
    autoOption: boolean;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * 対応するテーブルフィールド情報を取得します。
     */
    getTableFieldInfo(): any;
    /**
     * テーブルフィールドの選択肢を設定します。
     */
    private setOption;
    /**
     * 値の設定。
     */
    setValue(v: any): void;
}
//# sourceMappingURL=FieldSingleSelectField.d.ts.map