/**
 * @fileOverview FieldClassSelectFieldクラスを記述したファイルです。
 */
import { VarcharSingleSelectField } from '../../field/common/VarcharSingleSelectField.js';
/**
 * @class FieldClassSelectField
 *
 * @extends VarcharSingleSelectField
 */
export declare class FieldClassSelectField extends VarcharSingleSelectField {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * 参照フィールドを選択可能にするかを判定します。
     * @return 選択可能な場合true。
     */
    isRefFieldSelectable(): boolean;
    /**
     * オプション設定フィールドを取得します。
     * @return オプション設定フィールドの場合true。
     */
    isOption(): boolean;
}
//# sourceMappingURL=FieldClassSelectField.d.ts.map