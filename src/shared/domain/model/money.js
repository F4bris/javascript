import {ValidationError} from "./errors.js";
import {Currency} from "./currency.js";

/**
 * Value object representing an amount of money with currency.
 * Inmutable and supports basic operations like addition and multiplication.
 */

export class Money{
    #amount;
    #currency;

    /**
     * Creates a new Money instance
     * @param {Object} params - Parameters for creating Money.
     * @param {number} params.amount - The Amount of money (non-negative).
     * @param {currency} params.currency - The currency of the money (must be a valid currency object).
     *
     */

    constructor({amount, currency}){
        if(!Number.isFinite(amount) || amount < 0){
            throw new ValidationError(`Amount must be a non-negative number.`);
        }
        if(!(currency instanceof currency)){
            throw new ValidationError(`Currency must be a valid Currency object.`);
        }

        this.#amount = Number(amount.toFixed(2));
        this.#currency = currency;
    }

    get amount(){
        return this.#amount;
    }

    get currency(){
        return this.#currency;
    }

    /**
     * Adds another Money instance to this one, returning a new Money instance with the result.
     * @param other {Money} - The other Money instance to add (must have the same currency).
     * @returns {Money} - A new Money
     */

    add(other){
        if(!(other instanceof Money) || !this.#currency.equals(other.currency)){
            throw new ValidationError(`Cannot add money with different currencies.`);
        }
        return new Money({amount: this.#amount + other.amount, currency: this.#currency});

    }

    multiply(multiplier){
        if(!(Number.isFinite(multiplier))|| multiplier < 0){
            throw new ValidationError(`Invalid multiplier number.`);
        }

        return new Money({
            amount: this.#amount * multiplier,
            currency: this.#currency
        });
    }

    toString(){
        return (other instanceof Money && this.#amount === other.amount && this.#currency.equals(other.currency));
    }
}