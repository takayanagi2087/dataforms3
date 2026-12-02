/**
 * @fileOverview {@link EnumEditForm}クラスを記述したファイルです。
 */
import { EditForm } from '../../../controller/EditForm.js';
/**
 * @class EnumEditForm
 *
 * @extends EditForm
 */
export class EnumEditForm extends EditForm {
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
     * 言語に応じた名称フィールドを追加します。
     */
    remodelHtml() {
        const typeName = this.find('div.typeName');
        const hhtml = String(typeName.prop('outerHTML'));
        logger.log('hhtml=' + hhtml);
        const ohName = this.find('#optionTable thead th.optionName');
        const ohhtml = String(ohName.prop('outerHTML'));
        const tdName = this.find('#optionTable tbody td.optionName');
        const tdhtml = String(tdName.prop('outerHTML'));
        for (let i = 0; i < this.langList.length; i++) {
            // 各言語の列挙型名称フィールドを展開
            let nm = hhtml.replace('default', this.langList[i]);
            const fid = this.langList[i] + 'EnumName';
            nm = nm.replace(/enumName/g, fid);
            typeName.after(nm);
            // 各言語の列挙型選択肢名称ヘッダを展開
            const oh = ohhtml.replace(/default/g, this.langList[i]);
            ohName.after(oh);
            // 各言語の列挙型選択肢名称フィールドを展開
            const td = tdhtml.replace(/enumName/g, fid);
            tdName.after(td);
        }
        this.find('#optionTable th.footer').attr('colspan', '' + (5 + this.langList.length));
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach() {
        super.attach();
    }
}
