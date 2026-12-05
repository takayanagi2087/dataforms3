/**
 * @fileOverview MenuTableクラスを記述したファイルです。
 */
'use strict';
import { MessagesUtil } from '../../../util/MessagesUtil.js';
import { EditableHtmlTable } from '../../../htmltable/EditableHtmlTable.js';
/**
 * @class MenuTable
 *
 * @extends EditableHtmlTable
 */
export class MenuTable extends EditableHtmlTable {
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach() {
        logger.log('MenuTable=', this);
        const h = this.find('thead tr');
        const r = this.find('tbody tr');
        let cnt = 0;
        for (let i = 3; i < this.fields.length; i++) {
            const id = this.fields[i].id;
            const lang = id.replace('Name', '');
            logger.log('lang=' + lang);
            h.append('<th>' + MessagesUtil.getMessage('message.menuname', lang) + '</th>');
            const tag = "<td><input type='text' data-id='menuList[0]." +
                id +
                "' id='mainDiv.editForm.menuList[0]." +
                id +
                "' name='menuList[0]." +
                id +
                "'></td>";
            r.append(tag);
            cnt++;
        }
        this.find('th.footer').attr('colspan', 5 + cnt);
        super.attach();
    }
    /**
     * Dataformsのメニューをロックします。
     */
    lockDataformsMenu() {
        const table = this;
        for (let i = 0; i < table.getRowCount(); i++) {
            const path = table.getRowField(i, 'path').getValue();
            if (path.indexOf('/dataforms') === 0) {
                for (let j = 0; j < this.fields.length; j++) {
                    const fld = table.getRowField(i, this.fields[j].id);
                    fld.lock(true);
                }
                // table.parent.find("#" + this.selectorEscape("menuList[" + i + "].addButton")).prop("disabled", true);
                table.parent.find('#' + this.selectorEscape('menuList[' + i + '].deleteButton')).prop('disabled', true);
            }
        }
    }
    /**
     * パスの入力時にパッケージを自動展開する。
     * @param ev イベント情報。
     */
    setPackageName(ev) {
        const pf = $(ev.currentTarget);
        const path = $(ev.currentTarget).val();
        const form = this.getParentForm();
        const basePackage = form.get('appBasePackage').val();
        logger.log('path=' + path);
        logger.log('basePackage=' + basePackage);
        const fld = this.getSameRowField(pf, 'packageName');
        const pkg = basePackage + path;
        fld.val(pkg.replace('/', '.'));
    }
}
