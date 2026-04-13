// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v5.0.0/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "https://github.com/OpenZeppelin/openzeppelin-contracts/blob/v5.0.0/contracts/access/Ownable.sol";

contract CityPulseNFT is ERC721URIStorage, Ownable {
    uint256 public tokenCounter;

    mapping(uint256 => uint256) public timestamps;
    mapping(uint256 => string)  public cityTags;
    mapping(string  => uint256) public cityMintCount;

    constructor() ERC721("CityPulseNFT", "CPULSE") Ownable(msg.sender) {
        tokenCounter = 0;
    }

    function mintPulse(
        string memory tokenURI,
        string memory city
    ) external returns (uint256) {
        tokenCounter++;
        uint256 tokenId = tokenCounter;

        _safeMint(msg.sender, tokenId);
        _setTokenURI(tokenId, tokenURI);

        timestamps[tokenId]  = block.timestamp;
        cityTags[tokenId]    = city;
        cityMintCount[city]++;

        return tokenId;
    }

    function getTimestamp(uint256 tokenId) external view returns (uint256) {
        require(ownerOf(tokenId) != address(0), "Token does not exist");
        return timestamps[tokenId];
    }

    function getCity(uint256 tokenId) external view returns (string memory) {
        require(ownerOf(tokenId) != address(0), "Token does not exist");
        return cityTags[tokenId];
    }
}