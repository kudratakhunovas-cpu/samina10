
const emeraldInput = document.querySelector('#emerald');
const diamondInput = document.querySelector('#diamond');
const goldInput = document.querySelector('#gold');
const ironInput = document.querySelector('#iron');
const netheriteInput = document.querySelector('#netherite');

const inputs = {
    emerald: emeraldInput,
    diamond: diamondInput,
    gold: goldInput,
    iron: ironInput,
    netherite: netheriteInput
};

const converter = (element, type) => {
    element.oninput = async () => {
        try {
            const response = await fetch('converter.json');

            if (!response.ok) {
                throw new Error('Network error');
            }

            const data = await response.json();

            if (element.value === '') {
                Object.values(inputs).forEach(input => {
                    input.value = '';
                });
                return;
            }

            const amount = Number(element.value);

            if (!Number.isFinite(amount) || amount < 0) {
                return;
            }

            for (const currency in inputs) {
                if (currency !== type) {
                    inputs[currency].value =
                        (amount * data[type] / data[currency]).toFixed(2);
                }
            }

        } catch (error) {
            console.error('Ошибка в коде', error);
        }
    };
};

converter(emeraldInput, 'emerald');
converter(diamondInput, 'diamond');
converter(goldInput, 'gold');
converter(ironInput, 'iron');
converter(netheriteInput, 'netherite');
