/**
 * @fileOverview QueryOrTableClassNameFieldクラスを記述したファイルです。
 */
import { QueryClassNameField } from './QueryClassNameField.js';
/**
 * @class QueryOrTableClassNameField
 *
 * @extends QueryClassNameField
 */
export declare class QueryOrTableClassNameField extends QueryClassNameField {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * 関連フィールドの更新。
     */
    onUpdateRelationField(): void;
}
//# sourceMappingURL=QueryOrTableClassNameField.d.ts.map