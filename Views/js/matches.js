document
    .getElementById('btnSearch')
    .addEventListener(
        'click',
        searchCargo
    );

async function searchCargo()
{
    const cargoName =
        document
            .getElementById('cargoName')
            .value
            .trim();

    if(!cargoName)
    {
        alert('Please enter cargo name');
        return;
    }

    const response =
        await fetch(
            `/api/cargo/search/${cargoName}`
        );

    const result =
        await response.json();

    const tbody =
        document.querySelector(
            '#cargoTable tbody'
        );

    tbody.innerHTML = '';

    if(result.data.length === 0)
    {
        tbody.innerHTML =
        `
        <tr>
            <td colspan="5">
                No cargo found
            </td>
        </tr>
        `;
        return;
    }

    result.data.forEach(cargo =>
    {
        tbody.innerHTML +=
        `
        <tr>

            <td>${cargo.id}</td>

            <td>${cargo.cargo_name}</td>

            <td>${cargo.quantity}</td>

            <td>${cargo.email_id}</td>

            <td>

                <button
    class="btn btn-success"
    onclick="loadMatches(${cargo.id})">

    View Matches

</button>

            </td>

        </tr>
        `;
    });
}
async function loadMatches(cargoId)
{
    const response =
        await fetch(
            `/api/matches/cargo/${cargoId}`
        );

    const result =
        await response.json();

    const tbody =
        document.querySelector(
            '#matchTable tbody'
        );

    const cargoInfo =
        document.getElementById(
            'selectedCargoInfo'
        );

    const bestMatchCard =
        document.getElementById(
            'bestMatchCard'
        );

    // تنظيف البيانات القديمة دائماً
    tbody.innerHTML = '';

    cargoInfo.innerHTML = '';
    cargoInfo.style.display = 'none';

    bestMatchCard.innerHTML = '';

    if(result.data.length === 0)
    {
        tbody.innerHTML =
        `
        <tr>
            <td colspan="3"
                class="text-center text-danger">
                No Matches Found
            </td>
        </tr>
        `;

        return;
    }

    cargoInfo.style.display = 'block';

    cargoInfo.innerHTML =
    `
    <strong>Cargo ID:</strong>
    ${result.data[0].cargo_id}

    |

    <strong>Email ID:</strong>
    ${result.data[0].email_id}

    |

    <strong>Cargo:</strong>
    ${result.data[0].cargo_name}

    |

    <strong>Total Matches:</strong>
    ${result.data.length}
    `;

    const bestMatch =
        result.data[0];

    bestMatchCard.innerHTML =
    `
    <div class="alert alert-success">

        <strong>Best Match:</strong>

        ${bestMatch.vessel_name}

        (${bestMatch.score}%)

    </div>
    `;

    result.data.forEach(match =>
    {
        let badgeClass =
            'bg-danger';

        const score =
            parseFloat(match.score);

        if(score >= 90)
        {
            badgeClass =
                'bg-success';
        }
        else if(score >= 70)
        {
            badgeClass =
                'bg-primary';
        }
        else if(score >= 50)
        {
            badgeClass =
                'bg-warning';
        }

        tbody.innerHTML +=
        `
        <tr>

            <td>
                ${match.vessel_name}
            </td>

            <td>
                ${match.capacity}
            </td>

            <td>

                <span
                    class="badge ${badgeClass}">
                    ${score}%
                </span>

            </td>

        </tr>
        `;
    });
}