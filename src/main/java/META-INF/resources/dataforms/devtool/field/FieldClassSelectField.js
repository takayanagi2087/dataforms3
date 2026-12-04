/**
 * @fileOverview FieldClassSelectFieldクラスを記述したファイルです。
 */
'use strict';
// import { JsonResponse } from '../../response/JsonResponse.js';
// import { MessagesUtil } from '../../util/MessagesUtil.js';
// import { ValidationError } from '../../validator/ValidationError.js';
import { VarcharSingleSelectField } from '../../field/common/VarcharSingleSelectField.js';
/**
 * @class FieldClassSelectField
 *
 * @extends VarcharSingleSelectField
 */
export class FieldClassSelectField extends VarcharSingleSelectField {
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
        //
        // フィールドのイベント処理
        //
        // this.get()でフィールドのjQueryオブジェクトの取得が可能です。
        //
        // 変更時のイベント処理
        /*
        this.get().on('change', () => {
            // TODO:必要な処理を実装してください。
        });
        */
        // クリック時のイベント処理
        /*
        this.get().on('click', () => {
            // TODO:必要な処理を実装してください。
        });
        */
    }
    /**
     * 参照フィールドを選択可能にするかを判定します。
     * @return 選択可能な場合true。
     */
    isRefFieldSelectable() {
        const sidx = this.get().prop('selectedIndex');
        if (sidx >= 0) {
            if (this.optionList != null) {
                const list = this.optionList;
                logger.log('sidx = ' + sidx);
                logger.log('fieldType = ' + list[sidx].type);
                if (list[sidx].type == null || list[sidx].type === 'summary' || list[sidx].type === 'datefunc') {
                    return true;
                }
                else {
                    return false;
                }
            }
            else {
                return false;
            }
        }
        else {
            return false;
        }
    }
    /**
     * オプション設定フィールドを取得します。
     * @return オプション設定フィールドの場合true。
     */
    isOption() {
        const sidx = this.get().prop('selectedIndex');
        if (sidx >= 0) {
            if (this.optionList != null) {
                const list = this.optionList;
                logger.log('sidx = ' + sidx);
                logger.log('fieldType = ' + list[sidx].type);
                if (list[sidx].type === 'datefunc' || list[sidx].type === 'sqlfunc') {
                    return true;
                }
                else {
                    return false;
                }
            }
            else {
                return false;
            }
        }
        else {
            return false;
        }
    }
}
