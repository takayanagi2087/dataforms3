/**
 * @fileOverview TableOrSubQueryClassNameFieldクラスを記述したファイルです。
 */
import { SimpleClassNameField } from './SimpleClassNameField.js';
/**
 * @class TableOrSubQueryClassNameField
 *
 * @extends SimpleClassNameField
 */
export declare class TableOrSubQueryClassNameField extends SimpleClassNameField {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * テーブルクラス名の更新時の処理。
     */
    onUpdateRelationField(): void;
}
//# sourceMappingURL=TableOrSubQueryClassNameField.d.ts.map