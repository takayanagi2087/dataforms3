/**
 * @fileOverview {@link EnumEditForm}クラスを記述したファイルです。
 */
import { EditForm } from '../../../controller/EditForm.js';
/**
 * @class EnumEditForm
 *
 * @extends EditForm
 */
export declare class EnumEditForm extends EditForm {
    /**
     * 言語リスト。
     */
    langList: string[];
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * 言語に応じた名称フィールドを追加します。
     */
    remodelHtml(): void;
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
}
//# sourceMappingURL=EnumEditForm.d.ts.map