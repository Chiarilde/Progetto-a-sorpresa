import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
const MyCard = ({ flag, capital, continent, coatOfArms, subregion }) => {
    return (
        <Card style={{ width: "20rem" }}>
            <Card.Img variant="top" src={coatOfArms.png} />

            <Card.Body>
                <div className="d-flex align-items-center gap-2">
                    <Card.Title className="mb-0">{capital}</Card.Title>
                    <span style={{ fontSize: "1.5rem" }}>{flag}</span>
                </div>
                <div className="d-flex align-items-center gap-2">
                    <Card.Text className="mb-0">{continent}</Card.Text>
                    <span> - </span>
                    <Card.Text>{subregion}</Card.Text>
                </div>

                <Button variant="info" className="mt-2">
                    Salva Preferito
                </Button>
            </Card.Body>
        </Card>
    );
};

export default MyCard;
