/**
 * @fileOverview PathNameFieldクラスを記述したファイルです。
 */
'use strict';
import { VarcharField } from '../../field/sqltype/VarcharField.js';
/**
 * @class PathNameField
 *
 * @extends VarcharField
 */
export class PathNameField extends VarcharField {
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
        this.get().on('change', (ev) => {
            this.onChange(ev);
        });
        // クリック時のイベント処理
        /*
        this.get().on('click', () => {
            // TODO:必要な処理を実装してください。
        });
        */
    }
    /**
     * 変更イベント処理を行います。
     * @param ev イベント情報。
     */
    onChange(ev) {
        if (typeof this.parent.setPackageName === 'function') {
            this.parent.setPackageName(ev);
        }
    }
}
