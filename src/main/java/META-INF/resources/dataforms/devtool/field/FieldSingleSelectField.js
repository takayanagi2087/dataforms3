/**
 * @fileOverview FieldSingleSelectFieldクラスを記述したファイルです。
 */
'use strict';
// import { JsonResponse } from '../../response/JsonResponse.js';
// import { MessagesUtil } from '../../util/MessagesUtil.js';
// import { ValidationError } from '../../validator/ValidationError.js';
import { VarcharSingleSelectField } from '../../field/common/VarcharSingleSelectField.js';
/**
 * @class FieldSingleSelectField
 *
 * @extends VarcharSingleSelectField
 */
export class FieldSingleSelectField extends VarcharSingleSelectField {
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
        super.attach();
        if (this.autoOption) {
            this.get().on('focus', (ev) => {
                this.setEventId(ev);
                logger.log('this.id=' + this.id);
                const v = this.getValue();
                this.setOption();
                if (v != null) {
                    super.setValue(v);
                }
            });
        }
    }
    /**
     * 対応するテーブルフィールド情報を取得します。
     */
    getTableFieldInfo() {
        const tbl = this.getParentForm().getComponent('tableFieldList');
        logger.log('tbl=', tbl);
        return tbl.getTableFieldInfo(this.get().val());
    }
    /**
     * テーブルフィールドの選択肢を設定します。
     */
    setOption() {
        const tbl = this.getParentForm().getComponent('tableFieldList');
        logger.log('tbl=', tbl);
        const fclass = this.parent.getSameRowField(this, 'funcFieldClassName').getValue();
        const optlist = tbl.getFieldSelectOption(fclass);
        logger.log('fieldId=' + this.id);
        logger.log('optlist=', optlist);
        this.setOptionList(optlist);
    }
    /**
     * 値の設定。
     */
    setValue(v) {
        if (this.autoOption) {
            this.setOption();
        }
        super.setValue(v);
    }
}
