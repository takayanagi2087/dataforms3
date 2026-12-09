/**
 * @fileOverview {@link CalendarField}クラスを記述したファイルです。
 */
'use strict';
import { Field } from '../field/base/Field.js';
import { JsonResponse } from '../response/JsonResponse.js';
import { SimpleDateFormat } from '../util/SimpleDateFormat.js';
import { MessagesUtil } from '../util/MessagesUtil.js';
import { ClickHandler } from '../util/ClickHandler.js';
/**
 * @class CalendarField
 *
 * @extends Field
 */
export class CalendarField extends Field {
    /**
     * 日付フォーマット文字列。
     */
    #dateFormat = 'yyyy/MM/dd';
    /**
     * 年月日。
     */
    dateValue = null;
    /**
     * カレンダー情報。
     */
    calendarInfoValue = null;
    get calendarInfo() {
        return this.calendarInfoValue;
    }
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
        this.#dateFormat = MessagesUtil.getMessage(this.dateFormat);
        this.get().html(this.calendarHtml);
        this.get().append("<input type='hidden' name='" + this.id + "' />");
        for (let i = 0; i < this.weekList.length; i++) {
            const lang = this.weekList[i];
            if (lang !== null) {
                this.find(".week" + i).text(lang);
            }
        }
        this.setupTd();
        this.find(".prevMonthButton").on("click", () => {
            void this.onPrevMonth();
        });
        this.find(".nextMonthButton").on("click", () => {
            void this.onNextMonth();
        });
    }
    /**
     * 各TDのイベント処理を登録します。
     */
    setupTd() {
        let idx = 0;
        this.find("table.calendarTable td").each((_, td) => {
            $(td).attr("data-index", idx);
            $(td).attr("class", "dateCell");
            new ClickHandler($(td), (ev) => {
                this.onClickCell(ev);
            }, (ev) => {
                this.onDblClickCell(ev);
            });
            idx++;
        });
    }
    /**
     * 日付を選択します。
     * @param d 日付。
     */
    selectDate(d) {
        logger.log("this.dateValue=" + this.dateValue + ", " + d);
        this.dateValue = d;
        this.find("table.calendarTable td").each((_, td) => {
            const date = $(td).attr("data-date");
            if (this.dateValue == date) {
                $(td).addClass("selected");
            }
            else {
                $(td).removeClass("selected");
            }
        });
        this.find("[name='" + this.id + "']").val(this.dateValue ?? '');
    }
    /**
     * カレンダーのセルのクリックイベント処理。
     * @param ev イベント処理。
     */
    onClickCell(ev) {
        logger.log("onClickCell=", ev);
        const date = $(ev.currentTarget).attr("data-date");
        if (date != null) {
            this.selectDate(date);
        }
    }
    /**
     * カレンダーのセルのダブルクリックイベント処理。
     * @param ev イベント処理。
     */
    onDblClickCell(ev) {
        logger.log("onDblClickCell=", ev);
    }
    /**
     * 前の月を表示。
     */
    async onPrevMonth() {
        if (this.dateValue == null) {
            return;
        }
        const fmt = new SimpleDateFormat(this.#dateFormat);
        const d = fmt.parse(this.dateValue);
        if (d != null) {
            d.setMonth(d.getMonth() - 1);
            await this.setValue(fmt.format(d));
        }
    }
    /**
     * 次の月を表示。
     */
    async onNextMonth() {
        if (this.dateValue == null) {
            return;
        }
        const fmt = new SimpleDateFormat(this.#dateFormat);
        const d = fmt.parse(this.dateValue);
        if (d != null) {
            d.setMonth(d.getMonth() + 1);
            await this.setValue(fmt.format(d));
        }
    }
    /**
     * 日付毎の表示内容を取得します。
     * <pre>
     * このメソッドをオーバーライドしてアプリケーション毎の表示内容を作成してください。
     * </pre>
     * @param dateInfo 日付毎の情報。
     */
    getDateContents(dateInfo) {
        //		logger.log("dateInfo=", dateInfo);
        return "<div class='contents'></div>";
    }
    /**
     * 日付セルに設定するHTMLテキストを取得します。
     * @param idx セルインデックス。
     * @param dateInfo 日付情報。
     */
    getDateCellHtml(idx, dateInfo) {
        const fmt = new SimpleDateFormat(this.#dateFormat);
        const selectDate = fmt.parse(this.dateValue) ?? new Date();
        const d = fmt.parse(dateInfo.date) ?? new Date();
        let tag = "";
        const contents = this.getDateContents(dateInfo);
        if (selectDate.getFullYear() == d.getFullYear() && selectDate.getMonth() == d.getMonth()) {
            tag += '<div data-id="date' + idx + '" class="date">' + d.getDate() + "</div>";
            tag += contents;
        }
        else {
            tag += '<div data-id="date' + idx + '" class="outdate">' + (d.getMonth() + 1) + "/" + d.getDate() + "</div>";
            tag += contents;
        }
        return tag;
    }
    /**
     * カレンダーに表示する情報を取得します。
     * <pre>
     * 指定日付以外のパラメータが必要な場合、
     * このメソッドをオーバーライドしてください。
     * </pre>
     * @param dateValue 日付情報。
     * @returns カレンダーに表示する情報。
     */
    async getCalenderInfo(dateValue) {
        const m = this.getWebMethod("getCalenderInfo");
        const r = await m.execute(this.id + "=" + dateValue);
        return r;
    }
    async update() {
        await this.setValue(this.dateValue);
    }
    /**
     * 内容の再描画を行います。
     */
    updateContents() {
        const dateList = this.calendarInfoValue?.dateList ?? [];
        let idx = 0;
        this.find("table.calendarTable tbody tr").each((_, tr) => {
            $(tr).find("td").each((_, td) => {
                const dateInfo = dateList[idx];
                if (dateInfo !== undefined) {
                    const tag = this.getDateCellHtml(idx, dateInfo);
                    $(td).html(tag);
                    $(td).attr("data-date", dateInfo.date);
                }
                idx++;
            });
        });
    }
    /**
     * 日付を設定します。
     * @param v 日付。
     */
    async setValue(v) {
        logger.log("this.dateFormat=" + this.#dateFormat);
        if (v instanceof Date) {
            const fmt = new SimpleDateFormat(this.#dateFormat);
            this.dateValue = fmt.format(v);
        }
        else {
            this.dateValue = v;
        }
        if (this.dateValue != null) {
            const r = await this.getCalenderInfo(this.dateValue);
            if (r.status == JsonResponse.SUCCESS) {
                logger.log("r=", r);
                this.find(".monthYear").text(r.result.monthYear);
                this.calendarInfoValue = r.result;
                this.updateContents();
                this.selectDate(this.dateValue);
            }
        }
    }
    /**
     * 値を取得します。
     * @return 値の取得。
     */
    getValue() {
        if (this.dateValue != null) {
            const fmt = new SimpleDateFormat(this.#dateFormat);
            return fmt.parse(this.dateValue);
        }
        else {
            return null;
        }
    }
}
