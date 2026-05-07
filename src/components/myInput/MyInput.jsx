const MyInput = ({ country, setCountry, getCountries }) => {
    const onChangeCountry = (e) => {
        setCountry(e.target.value);
    };

    return (
        <div className="d-flex justify-content-center align-items-center m-5 gap-1">
            <input
                className="form-control rounded-2 shadow-sm w-auto px-4 py-2"
                name="country"
                type="text"
                placeholder="Cerca un Paese..."
                value={country}
                onChange={onChangeCountry}
            />

            <button
                className="btn btn-success rounded-2 px-4 py-2 shadow-sm"
                onClick={getCountries}
            >
                Cerca
            </button>
        </div>
    );
};

export default MyInput;
