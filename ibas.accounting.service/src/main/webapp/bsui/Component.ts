/**
 * @license
 * Copyright Color-Coding Studio. All Rights Reserved.
 *
 * Use of this source code is governed by an Apache License, Version 2.0
 * that can be found in the LICENSE file at http://www.apache.org/licenses/LICENSE-2.0
 */
namespace accounting {
    export namespace ui {
        export namespace component {
            /** 补充币种控件方法 */
            sap.extension.m.CurrencyRateSelect.prototype.loadCurrencyRate = function (this: sap.extension.m.CurrencyRateSelect, done: (result: number | Error) => void): void {
                const currency = this.getCurrency();
                const date = ibas.dates.toString(this.getDate(), "yyyy-MM-dd");
                const criteria = new ibas.Criteria();
                let condition = criteria.conditions.create();
                condition.alias = accounting.bo.CurrencyRate.PROPERTY_CURRENCY_NAME;
                condition.value = currency;
                condition = criteria.conditions.create();
                condition.alias = accounting.bo.CurrencyRate.PROPERTY_DATE_NAME;
                condition.value = date;
                const boRepository = new accounting.bo.BORepositoryAccounting();
                boRepository.fetchCurrencyRate({
                    criteria: criteria,
                    onCompleted: (opRslt) => {
                        if (opRslt.resultCode !== 0) {
                            done(new Error(opRslt.message));
                            return;
                        }
                        const rate = opRslt.resultObjects.firstOrDefault((item) => Number.isFinite(item.rate) && item.rate > 0);
                        done(rate ? rate.rate : new Error(ibas.i18n.prop("accounting_currency_exchange_not_found_rate", date, currency)));
                    }
                });
            };
        }
    }
}
